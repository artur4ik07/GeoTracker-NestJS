/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 26.0, "minX": 0.0, "maxY": 3312.0, "series": [{"data": [[0.0, 26.0], [0.1, 38.0], [0.2, 45.0], [0.3, 53.0], [0.4, 61.0], [0.5, 68.0], [0.6, 81.0], [0.7, 87.0], [0.8, 94.0], [0.9, 100.0], [1.0, 107.0], [1.1, 112.0], [1.2, 116.0], [1.3, 121.0], [1.4, 125.0], [1.5, 129.0], [1.6, 132.0], [1.7, 136.0], [1.8, 141.0], [1.9, 144.0], [2.0, 147.0], [2.1, 149.0], [2.2, 151.0], [2.3, 155.0], [2.4, 162.0], [2.5, 168.0], [2.6, 176.0], [2.7, 183.0], [2.8, 189.0], [2.9, 194.0], [3.0, 198.0], [3.1, 209.0], [3.2, 213.0], [3.3, 221.0], [3.4, 225.0], [3.5, 227.0], [3.6, 230.0], [3.7, 232.0], [3.8, 234.0], [3.9, 239.0], [4.0, 245.0], [4.1, 250.0], [4.2, 254.0], [4.3, 257.0], [4.4, 267.0], [4.5, 274.0], [4.6, 280.0], [4.7, 284.0], [4.8, 287.0], [4.9, 292.0], [5.0, 296.0], [5.1, 300.0], [5.2, 304.0], [5.3, 306.0], [5.4, 308.0], [5.5, 310.0], [5.6, 311.0], [5.7, 312.0], [5.8, 314.0], [5.9, 315.0], [6.0, 317.0], [6.1, 318.0], [6.2, 320.0], [6.3, 322.0], [6.4, 323.0], [6.5, 324.0], [6.6, 325.0], [6.7, 325.0], [6.8, 326.0], [6.9, 327.0], [7.0, 328.0], [7.1, 328.0], [7.2, 329.0], [7.3, 330.0], [7.4, 331.0], [7.5, 332.0], [7.6, 333.0], [7.7, 334.0], [7.8, 334.0], [7.9, 335.0], [8.0, 336.0], [8.1, 336.0], [8.2, 337.0], [8.3, 337.0], [8.4, 337.0], [8.5, 338.0], [8.6, 338.0], [8.7, 339.0], [8.8, 339.0], [8.9, 339.0], [9.0, 340.0], [9.1, 340.0], [9.2, 341.0], [9.3, 341.0], [9.4, 341.0], [9.5, 342.0], [9.6, 342.0], [9.7, 342.0], [9.8, 343.0], [9.9, 343.0], [10.0, 344.0], [10.1, 344.0], [10.2, 344.0], [10.3, 345.0], [10.4, 345.0], [10.5, 345.0], [10.6, 346.0], [10.7, 346.0], [10.8, 346.0], [10.9, 346.0], [11.0, 347.0], [11.1, 347.0], [11.2, 348.0], [11.3, 348.0], [11.4, 349.0], [11.5, 349.0], [11.6, 349.0], [11.7, 350.0], [11.8, 350.0], [11.9, 350.0], [12.0, 351.0], [12.1, 351.0], [12.2, 351.0], [12.3, 351.0], [12.4, 352.0], [12.5, 352.0], [12.6, 352.0], [12.7, 352.0], [12.8, 353.0], [12.9, 353.0], [13.0, 353.0], [13.1, 353.0], [13.2, 354.0], [13.3, 354.0], [13.4, 354.0], [13.5, 354.0], [13.6, 354.0], [13.7, 355.0], [13.8, 355.0], [13.9, 355.0], [14.0, 355.0], [14.1, 355.0], [14.2, 356.0], [14.3, 356.0], [14.4, 356.0], [14.5, 356.0], [14.6, 357.0], [14.7, 357.0], [14.8, 357.0], [14.9, 357.0], [15.0, 357.0], [15.1, 358.0], [15.2, 358.0], [15.3, 358.0], [15.4, 358.0], [15.5, 358.0], [15.6, 358.0], [15.7, 359.0], [15.8, 359.0], [15.9, 359.0], [16.0, 359.0], [16.1, 359.0], [16.2, 360.0], [16.3, 360.0], [16.4, 360.0], [16.5, 360.0], [16.6, 360.0], [16.7, 360.0], [16.8, 361.0], [16.9, 361.0], [17.0, 361.0], [17.1, 361.0], [17.2, 362.0], [17.3, 362.0], [17.4, 362.0], [17.5, 362.0], [17.6, 362.0], [17.7, 362.0], [17.8, 363.0], [17.9, 363.0], [18.0, 363.0], [18.1, 363.0], [18.2, 363.0], [18.3, 364.0], [18.4, 364.0], [18.5, 364.0], [18.6, 364.0], [18.7, 364.0], [18.8, 364.0], [18.9, 364.0], [19.0, 365.0], [19.1, 365.0], [19.2, 365.0], [19.3, 365.0], [19.4, 365.0], [19.5, 365.0], [19.6, 365.0], [19.7, 366.0], [19.8, 366.0], [19.9, 366.0], [20.0, 366.0], [20.1, 366.0], [20.2, 366.0], [20.3, 366.0], [20.4, 367.0], [20.5, 367.0], [20.6, 367.0], [20.7, 367.0], [20.8, 367.0], [20.9, 367.0], [21.0, 368.0], [21.1, 368.0], [21.2, 368.0], [21.3, 368.0], [21.4, 368.0], [21.5, 368.0], [21.6, 369.0], [21.7, 369.0], [21.8, 369.0], [21.9, 369.0], [22.0, 369.0], [22.1, 369.0], [22.2, 370.0], [22.3, 370.0], [22.4, 370.0], [22.5, 370.0], [22.6, 370.0], [22.7, 371.0], [22.8, 371.0], [22.9, 371.0], [23.0, 371.0], [23.1, 371.0], [23.2, 372.0], [23.3, 372.0], [23.4, 372.0], [23.5, 372.0], [23.6, 372.0], [23.7, 373.0], [23.8, 373.0], [23.9, 373.0], [24.0, 373.0], [24.1, 373.0], [24.2, 373.0], [24.3, 374.0], [24.4, 374.0], [24.5, 374.0], [24.6, 374.0], [24.7, 374.0], [24.8, 375.0], [24.9, 375.0], [25.0, 375.0], [25.1, 375.0], [25.2, 376.0], [25.3, 376.0], [25.4, 376.0], [25.5, 376.0], [25.6, 377.0], [25.7, 377.0], [25.8, 377.0], [25.9, 377.0], [26.0, 377.0], [26.1, 378.0], [26.2, 378.0], [26.3, 378.0], [26.4, 378.0], [26.5, 379.0], [26.6, 379.0], [26.7, 379.0], [26.8, 379.0], [26.9, 379.0], [27.0, 380.0], [27.1, 380.0], [27.2, 380.0], [27.3, 380.0], [27.4, 381.0], [27.5, 381.0], [27.6, 381.0], [27.7, 381.0], [27.8, 381.0], [27.9, 381.0], [28.0, 382.0], [28.1, 382.0], [28.2, 382.0], [28.3, 382.0], [28.4, 383.0], [28.5, 383.0], [28.6, 383.0], [28.7, 383.0], [28.8, 383.0], [28.9, 384.0], [29.0, 384.0], [29.1, 384.0], [29.2, 385.0], [29.3, 385.0], [29.4, 385.0], [29.5, 385.0], [29.6, 385.0], [29.7, 386.0], [29.8, 386.0], [29.9, 386.0], [30.0, 386.0], [30.1, 387.0], [30.2, 387.0], [30.3, 387.0], [30.4, 387.0], [30.5, 387.0], [30.6, 388.0], [30.7, 388.0], [30.8, 388.0], [30.9, 388.0], [31.0, 389.0], [31.1, 389.0], [31.2, 389.0], [31.3, 389.0], [31.4, 389.0], [31.5, 390.0], [31.6, 390.0], [31.7, 390.0], [31.8, 390.0], [31.9, 390.0], [32.0, 391.0], [32.1, 391.0], [32.2, 391.0], [32.3, 391.0], [32.4, 391.0], [32.5, 391.0], [32.6, 392.0], [32.7, 392.0], [32.8, 392.0], [32.9, 393.0], [33.0, 393.0], [33.1, 393.0], [33.2, 393.0], [33.3, 394.0], [33.4, 394.0], [33.5, 394.0], [33.6, 394.0], [33.7, 394.0], [33.8, 395.0], [33.9, 395.0], [34.0, 395.0], [34.1, 395.0], [34.2, 395.0], [34.3, 396.0], [34.4, 396.0], [34.5, 396.0], [34.6, 396.0], [34.7, 397.0], [34.8, 397.0], [34.9, 397.0], [35.0, 397.0], [35.1, 397.0], [35.2, 398.0], [35.3, 398.0], [35.4, 398.0], [35.5, 398.0], [35.6, 399.0], [35.7, 399.0], [35.8, 399.0], [35.9, 399.0], [36.0, 400.0], [36.1, 400.0], [36.2, 400.0], [36.3, 400.0], [36.4, 401.0], [36.5, 401.0], [36.6, 401.0], [36.7, 401.0], [36.8, 401.0], [36.9, 402.0], [37.0, 402.0], [37.1, 402.0], [37.2, 402.0], [37.3, 402.0], [37.4, 403.0], [37.5, 403.0], [37.6, 403.0], [37.7, 403.0], [37.8, 404.0], [37.9, 404.0], [38.0, 404.0], [38.1, 404.0], [38.2, 404.0], [38.3, 405.0], [38.4, 405.0], [38.5, 405.0], [38.6, 405.0], [38.7, 406.0], [38.8, 406.0], [38.9, 406.0], [39.0, 406.0], [39.1, 407.0], [39.2, 407.0], [39.3, 407.0], [39.4, 408.0], [39.5, 408.0], [39.6, 408.0], [39.7, 408.0], [39.8, 409.0], [39.9, 409.0], [40.0, 409.0], [40.1, 410.0], [40.2, 410.0], [40.3, 410.0], [40.4, 410.0], [40.5, 411.0], [40.6, 411.0], [40.7, 411.0], [40.8, 411.0], [40.9, 412.0], [41.0, 412.0], [41.1, 412.0], [41.2, 412.0], [41.3, 413.0], [41.4, 413.0], [41.5, 413.0], [41.6, 413.0], [41.7, 414.0], [41.8, 414.0], [41.9, 414.0], [42.0, 415.0], [42.1, 415.0], [42.2, 415.0], [42.3, 415.0], [42.4, 416.0], [42.5, 416.0], [42.6, 416.0], [42.7, 417.0], [42.8, 417.0], [42.9, 417.0], [43.0, 418.0], [43.1, 418.0], [43.2, 418.0], [43.3, 418.0], [43.4, 419.0], [43.5, 419.0], [43.6, 419.0], [43.7, 420.0], [43.8, 420.0], [43.9, 420.0], [44.0, 420.0], [44.1, 421.0], [44.2, 421.0], [44.3, 421.0], [44.4, 422.0], [44.5, 422.0], [44.6, 422.0], [44.7, 422.0], [44.8, 423.0], [44.9, 423.0], [45.0, 423.0], [45.1, 423.0], [45.2, 424.0], [45.3, 424.0], [45.4, 424.0], [45.5, 425.0], [45.6, 425.0], [45.7, 425.0], [45.8, 425.0], [45.9, 426.0], [46.0, 426.0], [46.1, 426.0], [46.2, 426.0], [46.3, 427.0], [46.4, 427.0], [46.5, 427.0], [46.6, 428.0], [46.7, 428.0], [46.8, 428.0], [46.9, 428.0], [47.0, 429.0], [47.1, 429.0], [47.2, 429.0], [47.3, 430.0], [47.4, 430.0], [47.5, 430.0], [47.6, 431.0], [47.7, 431.0], [47.8, 431.0], [47.9, 432.0], [48.0, 432.0], [48.1, 432.0], [48.2, 433.0], [48.3, 433.0], [48.4, 434.0], [48.5, 434.0], [48.6, 434.0], [48.7, 435.0], [48.8, 435.0], [48.9, 436.0], [49.0, 436.0], [49.1, 436.0], [49.2, 437.0], [49.3, 437.0], [49.4, 438.0], [49.5, 438.0], [49.6, 438.0], [49.7, 438.0], [49.8, 439.0], [49.9, 439.0], [50.0, 440.0], [50.1, 440.0], [50.2, 440.0], [50.3, 440.0], [50.4, 441.0], [50.5, 441.0], [50.6, 441.0], [50.7, 441.0], [50.8, 442.0], [50.9, 442.0], [51.0, 442.0], [51.1, 442.0], [51.2, 443.0], [51.3, 443.0], [51.4, 443.0], [51.5, 443.0], [51.6, 444.0], [51.7, 444.0], [51.8, 445.0], [51.9, 445.0], [52.0, 446.0], [52.1, 446.0], [52.2, 446.0], [52.3, 447.0], [52.4, 447.0], [52.5, 447.0], [52.6, 448.0], [52.7, 448.0], [52.8, 449.0], [52.9, 449.0], [53.0, 449.0], [53.1, 449.0], [53.2, 450.0], [53.3, 450.0], [53.4, 451.0], [53.5, 451.0], [53.6, 451.0], [53.7, 452.0], [53.8, 452.0], [53.9, 452.0], [54.0, 452.0], [54.1, 453.0], [54.2, 453.0], [54.3, 453.0], [54.4, 454.0], [54.5, 454.0], [54.6, 454.0], [54.7, 454.0], [54.8, 455.0], [54.9, 455.0], [55.0, 456.0], [55.1, 456.0], [55.2, 456.0], [55.3, 457.0], [55.4, 457.0], [55.5, 457.0], [55.6, 457.0], [55.7, 458.0], [55.8, 458.0], [55.9, 459.0], [56.0, 459.0], [56.1, 459.0], [56.2, 459.0], [56.3, 460.0], [56.4, 460.0], [56.5, 460.0], [56.6, 460.0], [56.7, 461.0], [56.8, 461.0], [56.9, 461.0], [57.0, 461.0], [57.1, 462.0], [57.2, 462.0], [57.3, 462.0], [57.4, 462.0], [57.5, 463.0], [57.6, 463.0], [57.7, 463.0], [57.8, 464.0], [57.9, 464.0], [58.0, 464.0], [58.1, 464.0], [58.2, 465.0], [58.3, 465.0], [58.4, 465.0], [58.5, 466.0], [58.6, 466.0], [58.7, 466.0], [58.8, 466.0], [58.9, 467.0], [59.0, 467.0], [59.1, 467.0], [59.2, 467.0], [59.3, 468.0], [59.4, 468.0], [59.5, 469.0], [59.6, 469.0], [59.7, 469.0], [59.8, 469.0], [59.9, 470.0], [60.0, 470.0], [60.1, 471.0], [60.2, 471.0], [60.3, 471.0], [60.4, 472.0], [60.5, 472.0], [60.6, 473.0], [60.7, 473.0], [60.8, 473.0], [60.9, 474.0], [61.0, 474.0], [61.1, 474.0], [61.2, 475.0], [61.3, 475.0], [61.4, 476.0], [61.5, 476.0], [61.6, 476.0], [61.7, 477.0], [61.8, 477.0], [61.9, 477.0], [62.0, 478.0], [62.1, 478.0], [62.2, 478.0], [62.3, 478.0], [62.4, 479.0], [62.5, 479.0], [62.6, 479.0], [62.7, 480.0], [62.8, 480.0], [62.9, 481.0], [63.0, 481.0], [63.1, 481.0], [63.2, 482.0], [63.3, 482.0], [63.4, 482.0], [63.5, 483.0], [63.6, 483.0], [63.7, 483.0], [63.8, 484.0], [63.9, 484.0], [64.0, 484.0], [64.1, 484.0], [64.2, 485.0], [64.3, 485.0], [64.4, 485.0], [64.5, 486.0], [64.6, 487.0], [64.7, 487.0], [64.8, 487.0], [64.9, 488.0], [65.0, 488.0], [65.1, 488.0], [65.2, 489.0], [65.3, 489.0], [65.4, 490.0], [65.5, 490.0], [65.6, 490.0], [65.7, 491.0], [65.8, 491.0], [65.9, 491.0], [66.0, 491.0], [66.1, 492.0], [66.2, 492.0], [66.3, 492.0], [66.4, 493.0], [66.5, 493.0], [66.6, 493.0], [66.7, 493.0], [66.8, 494.0], [66.9, 494.0], [67.0, 495.0], [67.1, 495.0], [67.2, 495.0], [67.3, 495.0], [67.4, 496.0], [67.5, 496.0], [67.6, 496.0], [67.7, 497.0], [67.8, 497.0], [67.9, 498.0], [68.0, 498.0], [68.1, 498.0], [68.2, 499.0], [68.3, 499.0], [68.4, 499.0], [68.5, 500.0], [68.6, 500.0], [68.7, 500.0], [68.8, 500.0], [68.9, 501.0], [69.0, 501.0], [69.1, 502.0], [69.2, 502.0], [69.3, 502.0], [69.4, 503.0], [69.5, 503.0], [69.6, 504.0], [69.7, 504.0], [69.8, 504.0], [69.9, 505.0], [70.0, 505.0], [70.1, 506.0], [70.2, 506.0], [70.3, 506.0], [70.4, 507.0], [70.5, 507.0], [70.6, 507.0], [70.7, 508.0], [70.8, 508.0], [70.9, 508.0], [71.0, 509.0], [71.1, 509.0], [71.2, 509.0], [71.3, 510.0], [71.4, 510.0], [71.5, 510.0], [71.6, 511.0], [71.7, 511.0], [71.8, 512.0], [71.9, 512.0], [72.0, 512.0], [72.1, 513.0], [72.2, 513.0], [72.3, 513.0], [72.4, 513.0], [72.5, 514.0], [72.6, 514.0], [72.7, 515.0], [72.8, 515.0], [72.9, 516.0], [73.0, 516.0], [73.1, 516.0], [73.2, 517.0], [73.3, 517.0], [73.4, 518.0], [73.5, 519.0], [73.6, 519.0], [73.7, 519.0], [73.8, 520.0], [73.9, 520.0], [74.0, 521.0], [74.1, 521.0], [74.2, 522.0], [74.3, 522.0], [74.4, 523.0], [74.5, 523.0], [74.6, 524.0], [74.7, 524.0], [74.8, 525.0], [74.9, 525.0], [75.0, 526.0], [75.1, 526.0], [75.2, 527.0], [75.3, 527.0], [75.4, 528.0], [75.5, 528.0], [75.6, 529.0], [75.7, 529.0], [75.8, 529.0], [75.9, 530.0], [76.0, 530.0], [76.1, 530.0], [76.2, 531.0], [76.3, 531.0], [76.4, 532.0], [76.5, 532.0], [76.6, 533.0], [76.7, 533.0], [76.8, 533.0], [76.9, 534.0], [77.0, 534.0], [77.1, 534.0], [77.2, 535.0], [77.3, 535.0], [77.4, 536.0], [77.5, 536.0], [77.6, 537.0], [77.7, 537.0], [77.8, 538.0], [77.9, 538.0], [78.0, 539.0], [78.1, 539.0], [78.2, 540.0], [78.3, 540.0], [78.4, 541.0], [78.5, 541.0], [78.6, 542.0], [78.7, 542.0], [78.8, 543.0], [78.9, 543.0], [79.0, 544.0], [79.1, 544.0], [79.2, 545.0], [79.3, 545.0], [79.4, 546.0], [79.5, 547.0], [79.6, 547.0], [79.7, 548.0], [79.8, 549.0], [79.9, 549.0], [80.0, 549.0], [80.1, 550.0], [80.2, 550.0], [80.3, 551.0], [80.4, 551.0], [80.5, 551.0], [80.6, 552.0], [80.7, 553.0], [80.8, 553.0], [80.9, 553.0], [81.0, 554.0], [81.1, 554.0], [81.2, 555.0], [81.3, 555.0], [81.4, 556.0], [81.5, 556.0], [81.6, 557.0], [81.7, 557.0], [81.8, 558.0], [81.9, 558.0], [82.0, 558.0], [82.1, 559.0], [82.2, 559.0], [82.3, 560.0], [82.4, 560.0], [82.5, 560.0], [82.6, 561.0], [82.7, 561.0], [82.8, 562.0], [82.9, 562.0], [83.0, 562.0], [83.1, 563.0], [83.2, 564.0], [83.3, 564.0], [83.4, 564.0], [83.5, 565.0], [83.6, 566.0], [83.7, 567.0], [83.8, 567.0], [83.9, 567.0], [84.0, 568.0], [84.1, 568.0], [84.2, 569.0], [84.3, 569.0], [84.4, 570.0], [84.5, 571.0], [84.6, 571.0], [84.7, 572.0], [84.8, 572.0], [84.9, 573.0], [85.0, 574.0], [85.1, 574.0], [85.2, 575.0], [85.3, 575.0], [85.4, 576.0], [85.5, 577.0], [85.6, 578.0], [85.7, 579.0], [85.8, 579.0], [85.9, 580.0], [86.0, 581.0], [86.1, 582.0], [86.2, 582.0], [86.3, 583.0], [86.4, 584.0], [86.5, 585.0], [86.6, 585.0], [86.7, 586.0], [86.8, 587.0], [86.9, 587.0], [87.0, 589.0], [87.1, 589.0], [87.2, 590.0], [87.3, 591.0], [87.4, 592.0], [87.5, 593.0], [87.6, 594.0], [87.7, 595.0], [87.8, 596.0], [87.9, 597.0], [88.0, 598.0], [88.1, 599.0], [88.2, 600.0], [88.3, 602.0], [88.4, 603.0], [88.5, 603.0], [88.6, 605.0], [88.7, 606.0], [88.8, 607.0], [88.9, 609.0], [89.0, 609.0], [89.1, 611.0], [89.2, 612.0], [89.3, 613.0], [89.4, 614.0], [89.5, 615.0], [89.6, 616.0], [89.7, 617.0], [89.8, 618.0], [89.9, 619.0], [90.0, 620.0], [90.1, 621.0], [90.2, 622.0], [90.3, 623.0], [90.4, 625.0], [90.5, 625.0], [90.6, 626.0], [90.7, 627.0], [90.8, 628.0], [90.9, 630.0], [91.0, 631.0], [91.1, 632.0], [91.2, 633.0], [91.3, 634.0], [91.4, 635.0], [91.5, 636.0], [91.6, 637.0], [91.7, 638.0], [91.8, 639.0], [91.9, 641.0], [92.0, 642.0], [92.1, 643.0], [92.2, 644.0], [92.3, 645.0], [92.4, 646.0], [92.5, 648.0], [92.6, 651.0], [92.7, 653.0], [92.8, 655.0], [92.9, 657.0], [93.0, 658.0], [93.1, 659.0], [93.2, 661.0], [93.3, 662.0], [93.4, 664.0], [93.5, 665.0], [93.6, 668.0], [93.7, 669.0], [93.8, 670.0], [93.9, 672.0], [94.0, 674.0], [94.1, 677.0], [94.2, 679.0], [94.3, 682.0], [94.4, 684.0], [94.5, 689.0], [94.6, 691.0], [94.7, 693.0], [94.8, 695.0], [94.9, 696.0], [95.0, 697.0], [95.1, 699.0], [95.2, 704.0], [95.3, 707.0], [95.4, 709.0], [95.5, 710.0], [95.6, 713.0], [95.7, 715.0], [95.8, 717.0], [95.9, 721.0], [96.0, 725.0], [96.1, 731.0], [96.2, 734.0], [96.3, 741.0], [96.4, 745.0], [96.5, 750.0], [96.6, 753.0], [96.7, 756.0], [96.8, 758.0], [96.9, 761.0], [97.0, 768.0], [97.1, 775.0], [97.2, 781.0], [97.3, 786.0], [97.4, 792.0], [97.5, 799.0], [97.6, 801.0], [97.7, 807.0], [97.8, 814.0], [97.9, 824.0], [98.0, 833.0], [98.1, 842.0], [98.2, 851.0], [98.3, 856.0], [98.4, 862.0], [98.5, 869.0], [98.6, 876.0], [98.7, 883.0], [98.8, 899.0], [98.9, 905.0], [99.0, 923.0], [99.1, 1005.0], [99.2, 1273.0], [99.3, 1395.0], [99.4, 1834.0], [99.5, 2077.0], [99.6, 2426.0], [99.7, 2767.0], [99.8, 3007.0], [99.9, 3178.0], [100.0, 3312.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 3984.0, "series": [{"data": [[0.0, 108.0], [600.0, 850.0], [700.0, 297.0], [800.0, 156.0], [900.0, 35.0], [1000.0, 6.0], [1100.0, 4.0], [1200.0, 5.0], [1300.0, 13.0], [1400.0, 4.0], [1500.0, 2.0], [100.0, 261.0], [1600.0, 2.0], [1700.0, 2.0], [1800.0, 3.0], [1900.0, 7.0], [2000.0, 3.0], [2100.0, 3.0], [2200.0, 7.0], [2300.0, 1.0], [2400.0, 3.0], [2500.0, 6.0], [2600.0, 3.0], [2700.0, 3.0], [2800.0, 1.0], [2900.0, 9.0], [3000.0, 7.0], [3100.0, 7.0], [200.0, 253.0], [3200.0, 8.0], [3300.0, 3.0], [300.0, 3782.0], [400.0, 3984.0], [500.0, 2412.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 3300.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 80.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 8428.0, "series": [{"data": [[0.0, 8428.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 3742.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 80.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 40.84699714013346, "minX": 1.79685036E12, "maxY": 50.0, "series": [{"data": [[1.79685042E12, 50.0], [1.79685048E12, 49.67016693591814], [1.79685036E12, 40.84699714013346]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685048E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 78.52631578947368, "minX": 1.0, "maxY": 632.730769230769, "series": [{"data": [[2.0, 593.0], [3.0, 594.0], [4.0, 597.0], [5.0, 602.0], [6.0, 613.0], [7.0, 613.0], [8.0, 530.3333333333334], [9.0, 78.52631578947368], [10.0, 90.11764705882351], [11.0, 95.69565217391303], [12.0, 120.0], [13.0, 136.95238095238093], [14.0, 222.08333333333334], [15.0, 226.76923076923077], [16.0, 283.0], [17.0, 200.52173913043475], [18.0, 150.53333333333336], [19.0, 136.48275862068965], [20.0, 212.29411764705878], [21.0, 216.24999999999997], [22.0, 152.29032258064515], [23.0, 176.82608695652175], [24.0, 211.30303030303028], [25.0, 154.97058823529414], [26.0, 182.03703703703704], [27.0, 242.74999999999997], [28.0, 347.1333333333334], [29.0, 403.50000000000006], [30.0, 303.83333333333326], [31.0, 247.35714285714283], [32.0, 242.0], [33.0, 275.11764705882354], [34.0, 329.9259259259259], [35.0, 283.11999999999995], [36.0, 279.3666666666666], [37.0, 265.31999999999994], [38.0, 307.962962962963], [39.0, 354.5833333333333], [40.0, 489.59999999999997], [41.0, 547.2222222222222], [42.0, 632.730769230769], [43.0, 444.04761904761904], [44.0, 394.69230769230774], [45.0, 380.16666666666663], [46.0, 407.25], [47.0, 500.52000000000015], [48.0, 451.07692307692315], [49.0, 409.2], [50.0, 486.30799823243376], [1.0, 591.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.33240816326519, 469.991020408162]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 6119.166666666667, "minX": 1.79685036E12, "maxY": 878633.9166666666, "series": [{"data": [[1.79685042E12, 878633.9166666666], [1.79685048E12, 506879.65], [1.79685036E12, 286326.81666666665]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685042E12, 18777.5], [1.79685048E12, 10832.5], [1.79685036E12, 6119.166666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685048E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 371.1358436606289, "minX": 1.79685036E12, "maxY": 535.2964458804514, "series": [{"data": [[1.79685042E12, 464.5318421870152], [1.79685048E12, 535.2964458804514], [1.79685036E12, 371.1358436606289]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685048E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 371.0738798856051, "minX": 1.79685036E12, "maxY": 535.285675821216, "series": [{"data": [[1.79685042E12, 464.5201926063984], [1.79685048E12, 535.285675821216], [1.79685036E12, 371.0738798856051]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685048E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.79685036E12, "maxY": 5.983317445185902, "series": [{"data": [[1.79685042E12, 2.4130164647405996], [1.79685048E12, 0.0], [1.79685036E12, 5.983317445185902]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685048E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 26.0, "minX": 1.79685036E12, "maxY": 3312.0, "series": [{"data": [[1.79685042E12, 1030.0], [1.79685048E12, 3312.0], [1.79685036E12, 1123.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685042E12, 603.0], [1.79685048E12, 708.0], [1.79685036E12, 557.1000000000001]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685042E12, 756.0], [1.79685048E12, 2761.5999999999967], [1.79685036E12, 801.0199999999995]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685042E12, 658.0], [1.79685048E12, 859.0], [1.79685036E12, 642.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685042E12, 273.0], [1.79685048E12, 306.0], [1.79685036E12, 26.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685042E12, 443.0], [1.79685048E12, 460.0], [1.79685036E12, 382.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685048E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 48.0, "minX": 11.0, "maxY": 3167.0, "series": [{"data": [[11.0, 2731.0], [15.0, 2142.0], [18.0, 1388.0], [25.0, 3167.0], [30.0, 48.0], [42.0, 735.0], [55.0, 699.0], [62.0, 837.0], [70.0, 532.0], [75.0, 570.0], [72.0, 532.5], [76.0, 632.5], [77.0, 659.0], [78.0, 578.5], [82.0, 587.0], [84.0, 656.0], [86.0, 668.5], [88.0, 471.0], [91.0, 551.0], [94.0, 428.0], [93.0, 521.0], [92.0, 446.5], [95.0, 637.0], [96.0, 468.0], [97.0, 430.0], [99.0, 564.0], [98.0, 509.0], [102.0, 406.5], [101.0, 512.0], [100.0, 489.5], [103.0, 451.5], [106.0, 436.5], [104.0, 438.5], [107.0, 444.0], [105.0, 484.0], [110.0, 421.5], [108.0, 459.0], [109.0, 453.0], [111.0, 442.0], [113.0, 406.0], [112.0, 417.5], [114.0, 386.0], [117.0, 426.0], [118.0, 415.5], [119.0, 367.0], [116.0, 408.0], [120.0, 406.0], [123.0, 440.5], [122.0, 425.0], [121.0, 399.0], [124.0, 369.0], [127.0, 397.0], [126.0, 405.0], [125.0, 364.0], [133.0, 396.0], [129.0, 370.0], [128.0, 381.0], [137.0, 368.0], [143.0, 351.0], [138.0, 374.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 143.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 48.0, "minX": 11.0, "maxY": 3167.0, "series": [{"data": [[11.0, 2731.0], [15.0, 2142.0], [18.0, 1388.0], [25.0, 3167.0], [30.0, 48.0], [42.0, 735.0], [55.0, 699.0], [62.0, 837.0], [70.0, 532.0], [75.0, 570.0], [72.0, 532.5], [76.0, 632.5], [77.0, 659.0], [78.0, 578.5], [82.0, 587.0], [84.0, 656.0], [86.0, 668.5], [88.0, 471.0], [91.0, 551.0], [94.0, 428.0], [93.0, 521.0], [92.0, 446.0], [95.0, 637.0], [96.0, 468.0], [97.0, 430.0], [99.0, 564.0], [98.0, 509.0], [102.0, 406.5], [101.0, 512.0], [100.0, 489.5], [103.0, 451.5], [106.0, 436.5], [104.0, 438.5], [107.0, 444.0], [105.0, 484.0], [110.0, 421.5], [108.0, 459.0], [109.0, 453.0], [111.0, 442.0], [113.0, 406.0], [112.0, 417.5], [114.0, 386.0], [117.0, 426.0], [118.0, 415.5], [119.0, 367.0], [116.0, 408.0], [120.0, 406.0], [123.0, 440.5], [122.0, 425.0], [121.0, 399.0], [124.0, 369.0], [127.0, 397.0], [126.0, 405.0], [125.0, 364.0], [133.0, 396.0], [129.0, 370.0], [128.0, 381.0], [137.0, 368.0], [143.0, 351.0], [138.0, 374.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 143.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 35.8, "minX": 1.79685036E12, "maxY": 107.3, "series": [{"data": [[1.79685042E12, 107.3], [1.79685048E12, 61.06666666666667], [1.79685036E12, 35.8]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685048E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 34.96666666666667, "minX": 1.79685036E12, "maxY": 107.3, "series": [{"data": [[1.79685042E12, 107.3], [1.79685048E12, 61.9], [1.79685036E12, 34.96666666666667]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685048E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 34.96666666666667, "minX": 1.79685036E12, "maxY": 107.3, "series": [{"data": [[1.79685042E12, 107.3], [1.79685048E12, 61.9], [1.79685036E12, 34.96666666666667]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685048E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 34.96666666666667, "minX": 1.79685036E12, "maxY": 107.3, "series": [{"data": [[1.79685042E12, 107.3], [1.79685048E12, 61.9], [1.79685036E12, 34.96666666666667]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685048E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

